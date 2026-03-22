/**
 * Internationalization methods for '2048' game.
 * 
 * @author Igor A. <a4vi2r@gmail.com>
 */

'use strict';

var Localizer = (function(lang) {
	var defaultMsgs = {
		intro : 'Join the MLs!',
		new_game : 'New Game',
		undo : 'Undo',
		keep_going : 'Keep going',
		try_again : 'Try again',
		ok : 'OK',
		cancel : 'Cancel',
		start_a_new_game : 'Start a new game?',
		undo_the_current_move : 'Undo the current move?',
		you_win : 'You win!',
		game_over : 'Game over!'
	};

	var localizedMsgs = {};

	this.lang = lang || 'cn';

	switch (this.lang) {
	case 'ru':
		localizedMsgs = {
			intro : 'Объединяйте числа и получите <strong>2048!</strong>',
			new_game : 'Новая игра',
			undo : 'Отменить ход',
			keep_going : 'Продолжайте',
			try_again : 'Попробовать ещё раз',
			ok : 'ОК',
			cancel : 'Отмена',
			start_a_new_game : 'Начать новую игру?',
			undo_the_current_move : 'Отменить текущий ход?',
			you_win : 'Вы победили!',
			game_over : 'Игра закончена!'
		};
		break;
	case 'cn':
		localizedMsgs = {
			intro : '合并ML，得到 <strong>兔头!</strong>',
			new_game : '新游戏',
			undo : '撤销',
			keep_going : '继续游戏',
			try_again : '重新开始',
			ok : '确定',
			cancel : '取消',
			start_a_new_game : '开始新游戏？',
			undo_the_current_move : '撤销当前移动？',
			you_win : '你赢了！',
			game_over : '游戏结束！'
		};
		break;
	}

	// In Android (ES5 and earlier) we can not use Object.assign method
	this.messages = mergeObjects(defaultMsgs, localizedMsgs);

	/**
	 * Return localized string by key or default english string if key not
	 * found.
	 */
	this.get = function(key) {
		if (typeof this.messages[key] === 'string') {
			return this.messages[key];
		}
		return '';
	};

	return this;
});

/**
 * Overwrites o1's values with o2's and adds o2's if non existent in o1.
 */
function mergeObjects(o1, o2) {
	var r = {};
	for ( var attrname in o1) {
		r[attrname] = o1[attrname];
	}
	for ( var attrname in o2) {
		r[attrname] = o2[attrname];
	}
	return r;
}

/**
 * Retrieve GET parameter's value from query.
 */
function findGetParameter(name) {
	var r = null, tmp = [];
	var items = location.search.substr(1).split('&');
	for (var index = 0; index < items.length; index++) {
		tmp = items[index].split('=');
		if (tmp[0] === name) {
			r = decodeURIComponent(tmp[1]);
		}
	}
	return r;
}

// Usage: i18n.get('key')
export default new Localizer(findGetParameter('lang'));
