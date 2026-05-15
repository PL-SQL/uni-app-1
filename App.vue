<script>
import { auth } from '@/utils'

export default {
	onLaunch: function() {
		console.log('App Launch')
		this.checkLoginStatus()
	},
	onShow: function() {
		console.log('App Show')
	},
	onHide: function() {
		console.log('App Hide')
	},
	methods: {
		checkLoginStatus() {
			if (auth.isLogin()) {
				console.log('已登录')
			} else {
				console.log('未登录')
			}
		}
	}
}
</script>

<style>
page {
	background-color: #F5F5F5;
	font-size: 14px;
	color: #333;
}

view, text, image, button {
	box-sizing: border-box;
}

.btn-primary {
	background-color: #2979FF;
	color: #FFFFFF;
	border-radius: 8px;
	font-size: 16px;
	padding: 12px 24px;
	border: none;
}

.text-primary {
	color: #2979FF;
}

.text-secondary {
	color: #666;
}

.text-placeholder {
	color: #999;
}

.bg-primary {
	background-color: #FFFFFF;
}

.bg-secondary {
	background-color: #F5F5F5;
}

.card {
	background-color: #FFFFFF;
	border-radius: 8px;
	padding: 16px;
	margin: 10px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.flex {
	display: flex;
}

.flex-center {
	display: flex;
	align-items: center;
	justify-content: center;
}

.flex-between {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.flex-wrap {
	flex-wrap: wrap;
}

.flex-1 {
	flex: 1;
}

.text-ellipsis {
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.text-ellipsis-2 {
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
	overflow: hidden;
}
</style>
